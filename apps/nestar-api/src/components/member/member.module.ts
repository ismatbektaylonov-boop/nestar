import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import FollowSchema from '../../schemas/Follow.model.js';
import MemberSchema from '../../schemas/Member.model.js';
import { AuthModule } from '../auth/auth.module.js';
import { LikeModule } from '../like/like.module.js';
import { ViewModule } from '../view/view.module.js';
import { MemberResolver } from './member.resolver.js';
import { MemberService } from './member.service.js';

@Module({
	imports: [
		MongooseModule.forFeature([
			{
				name: 'Member',
				schema: MemberSchema,
			},
		]),
		MongooseModule.forFeature([
			{
				name: 'Follow',
				schema: FollowSchema,
			},
		]),
		AuthModule,
		ViewModule,
		LikeModule,
	],
	providers: [MemberResolver, MemberService],
	exports: [MemberService],
})
export class MemberModule {}
